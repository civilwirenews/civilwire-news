import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

const PublicationPackageSchema = z.object({
  publication_id: z.string().min(1),
  publication_status: z.literal("APPROVED"),

  title: z.string().min(1),
  state: z.string().min(1),
  article_body: z.string().min(1),

  bill_number: z.string().optional().nullable(),
  legislative_session: z.string().optional().nullable(),
  summary: z.string().optional().nullable(),
  editor: z.string().optional().nullable(),
  source_document_url: z.string().url().optional().nullable(),
});

function createSlug(title: string, publicationId: string) {
  const titleSlug = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const publicationHash = createHash("sha256")
    .update(publicationId)
    .digest("hex")
    .slice(0, 10);

  return `${titleSlug}-${publicationHash}`;
}

export async function POST(request: NextRequest) {
  const publishingSecret =
    process.env.CIVILWIRE_PUBLISHING_SECRET;

  const supabaseUrl =
    process.env.SUPABASE_URL;

  const supabaseSecret =
    process.env.SUPABASE_SECRET_KEY;

  if (!publishingSecret) {
    return NextResponse.json(
      {
        success: false,
        error: "Publishing API is not configured.",
      },
      { status: 500 }
    );
  }

  if (!supabaseUrl || !supabaseSecret) {
    return NextResponse.json(
      {
        success: false,
        error: "Article storage is not configured.",
      },
      { status: 500 }
    );
  }

  const authorization =
    request.headers.get("authorization");

  if (authorization !== `Bearer ${publishingSecret}`) {
  console.error("AUTH DEBUG", {
    authorizationPresent: authorization !== null,
    authorizationLength: authorization?.length ?? 0,
    secretLoaded: !!publishingSecret,
    secretLength: publishingSecret?.length ?? 0,
    expectedLength: publishingSecret
      ? `Bearer ${publishingSecret}`.length
      : 0,
    startsWithBearer: authorization?.startsWith("Bearer ") ?? false,
  });

  return NextResponse.json(
    {
      success: false,
      error: "Unauthorized.",
    },
    { status: 401 }
  );
}

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid JSON payload.",
      },
      { status: 400 }
    );
  }

  const validation =
    PublicationPackageSchema.safeParse(body);

  if (!validation.success) {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid publication package.",
        details: validation.error.flatten(),
      },
      { status: 400 }
    );
  }

  const publicationPackage = validation.data;

  const slug = createSlug(
    publicationPackage.title,
    publicationPackage.publication_id
  );

  const canonicalUrl =
    `https://civilwire.news/article/${slug}`;

  const supabase = createClient(
    supabaseUrl,
    supabaseSecret,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    }
  );

  try {
    const {
      data: existing,
      error: existingError,
    } = await supabase
      .from("articles")
      .select(
        "id, publication_id, slug, canonical_url, published_at"
      )
      .eq(
        "publication_id",
        publicationPackage.publication_id
      )
      .maybeSingle();

    if (existingError) {
      throw existingError;
    }

    if (existing) {
      return NextResponse.json(
        {
          success: true,
          workflow_status:
            "PUBLICATION_ALREADY_EXISTS",
          publication: existing,
        },
        { status: 200 }
      );
    }

    const {
      data: inserted,
      error: insertError,
    } = await supabase
      .from("articles")
      .insert({
        publication_id:
          publicationPackage.publication_id,

        title:
          publicationPackage.title,

        slug,

        state:
          publicationPackage.state,

        bill_number:
          publicationPackage.bill_number ?? null,

        legislative_session:
          publicationPackage.legislative_session ??
          null,

        summary:
          publicationPackage.summary ?? null,

        article_body:
          publicationPackage.article_body,

        editor:
          publicationPackage.editor ?? null,

        publication_status:
          publicationPackage.publication_status,

        canonical_url:
          canonicalUrl,

        source_document_url:
          publicationPackage.source_document_url ??
          null,

        published_at:
          new Date().toISOString(),
      })
      .select(
        "id, publication_id, slug, canonical_url, published_at"
      )
      .single();

    if (insertError) {
      if (insertError.code === "23505") {
        const {
          data: duplicate,
          error: duplicateError,
        } = await supabase
          .from("articles")
          .select(
            "id, publication_id, slug, canonical_url, published_at"
          )
          .eq(
            "publication_id",
            publicationPackage.publication_id
          )
          .single();

        if (duplicateError) {
          throw duplicateError;
        }

        return NextResponse.json(
          {
            success: true,
            workflow_status:
              "PUBLICATION_ALREADY_EXISTS",
            publication: duplicate,
          },
          { status: 200 }
        );
      }

      throw insertError;
    }

    return NextResponse.json(
      {
        success: true,
        workflow_status: "PUBLICATION_STORED",
        publication: inserted,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "CivilWire publishing database error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Failed to store publication.",
      },
      { status: 500 }
    );
  }
}