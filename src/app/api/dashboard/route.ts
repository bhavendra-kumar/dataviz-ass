import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import DataRecord from "@/models/DataRecord";

export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);

    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "50", 10);
    const skip = (page - 1) * limit;

    const sortBy = searchParams.get("sortBy") || "createdAt";
    const order = searchParams.get("order") === "desc" ? -1 : 1;

    const query: Record<string, unknown> = {};

    const exactMatchFields = [
      "end_year",
      "topic",
      "sector",
      "region",
      "pestle",
      "source",
      "country",
      "city",
      "start_year",
    ];

    exactMatchFields.forEach((field) => {
      const val = searchParams.get(field);
      if (val) {
        query[field] = val;
      }
    });

    const numberMatchFields = ["likelihood", "relevance", "intensity"];
    numberMatchFields.forEach((field) => {
      const val = searchParams.get(field);
      if (val) {
        const parsed = parseInt(val, 10);
        if (!isNaN(parsed)) {
          query[field] = parsed;
        }
      }
    });

    const search = searchParams.get("search");
    if (search) {
      query.$text = { $search: search };
    }

    const records = await DataRecord.find(query)
      .sort({ [sortBy]: order })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await DataRecord.countDocuments(query);

    return NextResponse.json(
      {
        success: true,
        data: records,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Error in /api/dashboard GET:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
