import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import DataRecord from "@/models/DataRecord";

const ALLOWED_GROUP_FIELDS = [
  "region",
  "country",
  "topic",
  "sector",
  "source",
  "pestle",
  "end_year",
];

export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const groupBy = searchParams.get("group_by") || "sector";

    if (!ALLOWED_GROUP_FIELDS.includes(groupBy)) {
      return NextResponse.json(
        { success: false, error: `Invalid group_by field. Allowed fields: ${ALLOWED_GROUP_FIELDS.join(", ")}` },
        { status: 400 }
      );
    }

    const aggregationPipeline = [
      {
        $match: {
          [groupBy]: { $ne: "" }, 
        },
      },
      {
        $group: {
          _id: `$${groupBy}`,
          value: { $sum: "$intensity" }, 
          avgIntensity: { $avg: "$intensity" },
          avgLikelihood: { $avg: "$likelihood" },
          avgRelevance: { $avg: "$relevance" },
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          [groupBy]: "$_id",
          value: 1,
          avgIntensity: 1,
          avgLikelihood: 1,
          avgRelevance: 1,
          count: 1,
        },
      },
      {
        $sort: { value: -1 } as Record<string, 1 | -1>, 
      },
      {
        $limit: 50, 
      },
    ];

    const results = await DataRecord.aggregate(aggregationPipeline);

    return NextResponse.json({ success: true, data: results }, { status: 200 });
  } catch (error: unknown) {
    console.error("Error in /api/dashboard/charts GET:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
