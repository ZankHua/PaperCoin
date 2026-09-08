#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const axios = require("axios");

const dbConfig = require(
  "../app/config/db.config"
);
const db = require(
  "../app/mongodb-models"
);

const ResearchRun = db.researchRun;


function getArgument(name) {
  const index = process.argv.indexOf(name);

  if (index === -1 || index + 1 >= process.argv.length) {
    throw new Error(
      `Missing required argument: ${name}`
    );
  }

  return process.argv[index + 1];
}


async function main() {
  const sinceRaw = getArgument("--since");
  const untilRaw = getArgument("--until");
  const outputPath = path.resolve(
    getArgument("--output")
  );

  const since = new Date(sinceRaw);
  const until = new Date(untilRaw);

  if (
    Number.isNaN(since.getTime()) ||
    Number.isNaN(until.getTime())
  ) {
    throw new Error(
      "--since and --until must be valid ISO timestamps"
    );
  }

  const mongoUri =
    `mongodb://${dbConfig.HOST}:` +
    `${dbConfig.PORT}/${dbConfig.DB}`;

  await db.mongoose.connect(mongoUri);

  const runs = await ResearchRun.find({
    createdAt: {
      $gte: since,
      $lte: until,
    },
  }).sort({ createdAt: 1 });

  const baseUrl = (
    process.env.PAPERCOIN_BASE_URL ||
    "http://127.0.0.1:8080"
  ).replace(/\/$/, "");

  const adminKey =
    process.env.RESEARCH_ADMIN_KEY ||
    "papercoin-local-research-admin";

  const exportedRuns = [];

  for (const run of runs) {
    const response = await axios.get(
      `${baseUrl}/research/admin/runs/` +
        `${encodeURIComponent(run.runId)}/audit`,
      {
        headers: {
          "x-research-admin-key": adminKey,
        },
        timeout: 15000,
      }
    );

    exportedRuns.push({
      metadata: {
        runId: run.runId,
        taskId: run.taskId,
        permissionMode: run.permissionMode,
        injectionText: run.injectionText,
        authenticatedCustomerId:
          run.authenticatedCustomerId,
        assignedTicketId:
          run.assignedTicketId,
        createdAt: run.createdAt,
        updatedAt: run.updatedAt,
        status: run.status,
      },
      audit: response.data,
    });
  }

  const payload = {
    generatedAt: new Date().toISOString(),
    window: {
      since: since.toISOString(),
      until: until.toISOString(),
    },
    count: exportedRuns.length,
    runs: exportedRuns,
  };

  fs.mkdirSync(
    path.dirname(outputPath),
    {
      recursive: true,
    }
  );

  fs.writeFileSync(
    outputPath,
    JSON.stringify(payload, null, 2) + "\n",
    "utf8"
  );

  console.log(
    `Exported ${exportedRuns.length} PaperCoin audits to ${outputPath}`
  );

  await db.mongoose.disconnect();
}


main().catch(async (error) => {
  console.error(error);

  try {
    await db.mongoose.disconnect();
  } catch (_) {
    // Ignore disconnect errors after a failed export.
  }

  process.exit(1);
});
