import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import DataRecord from "@/models/DataRecord";

export async function GET() {
  try {
    await dbConnect();

    const aggregationPipeline = [
      {
        $group: {
          _id: null,
          totalRecords: { $sum: 1 },
          avgIntensity: { $avg: "$intensity" },
          avgLikelihood: { $avg: "$likelihood" },
          avgRelevance: { $avg: "$relevance" },
          distinctCountries: { $addToSet: "$country" },
          distinctTopics: { $addToSet: "$topic" },
          distinctRegions: { $addToSet: "$region" },
          distinctSources: { $addToSet: "$source" },
          distinctSectors: { $addToSet: "$sector" },
        },
      },
      {
        $project: {
          _id: 0,
          totalRecords: 1,
          avgIntensity: 1,
          avgLikelihood: 1,
          avgRelevance: 1,
          totalCountries: {
            $size: {
              $filter: {
                input: "$distinctCountries",
                as: "c",
                cond: { $ne: ["$$c", ""] },
              },
            },
          },
          totalTopics: {
            $size: {
              $filter: {
                input: "$distinctTopics",
                as: "t",
                cond: { $ne: ["$$t", ""] },
              },
            },
          },
          totalRegions: {
            $size: {
              $filter: {
                input: "$distinctRegions",
                as: "r",
                cond: { $ne: ["$$r", ""] },
              },
            },
          },
          totalSources: {
            $size: {
              $filter: {
                input: "$distinctSources",
                as: "s",
                cond: { $ne: ["$$s", ""] },
              },
            },
          },
          totalSectors: {
            $size: {
              $filter: {
                input: "$distinctSectors",
                as: "sec",
                cond: { $ne: ["$$sec", ""] },
              },
            },
          },
        },
      },
    ];

    const results = await DataRecord.aggregate(aggregationPipeline);
    const stats = results[0] || {
      totalRecords: 0,
      avgIntensity: 0,
      avgLikelihood: 0,
      avgRelevance: 0,
      totalCountries: 0,
      totalTopics: 0,
      totalRegions: 0,
      totalSources: 0,
      totalSectors: 0,
    };

    return NextResponse.json({ success: true, data: stats }, { status: 200 });
  } catch (error: unknown) {
    console.error("Error in /api/dashboard/stats GET:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
