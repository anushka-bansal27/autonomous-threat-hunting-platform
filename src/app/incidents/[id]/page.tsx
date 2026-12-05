import { adminDb } from "@/lib/firebase/admin";
import { Incident, SecurityEvent, AIAnalysis } from "@/types";
import { notFound } from "next/navigation";
import { QueryDocumentSnapshot } from "firebase-admin/firestore";
import { IncidentInvestigationClient } from "@/components/incidents/IncidentInvestigationClient";
import { serializeFirestore } from "@/lib/firebase/serialize";
import { DEMO_AI_ANALYSES, DEMO_EVENTS, DEMO_INCIDENTS } from "@/lib/demo-data";

export async function generateStaticParams() {
  return [
    { id: "demo-incident" },
    { id: "INC-000785" },
    { id: "INC-000783" },
    { id: "INC-000782" },
  ];
}

export default async function IncidentInvestigationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  if (!resolvedParams?.id) return notFound();

  const demoMatch =
    DEMO_INCIDENTS.find((i) => i.id === resolvedParams.id) || DEMO_INCIDENTS[0];

  let incident: Incident = { ...demoMatch, id: resolvedParams.id };
  let timelineEvents: SecurityEvent[] = DEMO_EVENTS.filter(
    (e) => e.incidentId === resolvedParams.id
  );
  if (timelineEvents.length === 0) {
    timelineEvents = DEMO_EVENTS.filter((e) => e.incidentId === "demo-incident");
  }
  let aiAnalysis: AIAnalysis | null =
    DEMO_AI_ANALYSES[resolvedParams.id] || DEMO_AI_ANALYSES["demo-incident"];

  try {
    const doc = await adminDb.collection("incidents").doc(resolvedParams.id).get();
    if (doc.exists) {
      incident = serializeFirestore<Incident>({
        ...doc.data(),
        id: doc.id,
      });

      const eventsQuery = await adminDb
        .collection("security_events")
        .where("incidentId", "==", incident.id)
        .get();

      const rawTimelineEvents = eventsQuery.docs.map((d: QueryDocumentSnapshot) =>
        serializeFirestore<SecurityEvent>({ ...d.data(), id: d.id })
      );

      if (rawTimelineEvents.length > 0) {
        timelineEvents = rawTimelineEvents.sort(
          (a: SecurityEvent, b: SecurityEvent) =>
            new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
        );
      }

      const aiQuery = await adminDb
        .collection("ai_analyses")
        .where("incidentId", "==", incident.id)
        .limit(1)
        .get();

      if (!aiQuery.empty) {
        aiAnalysis = serializeFirestore<AIAnalysis>({
          ...aiQuery.docs[0].data(),
          id: aiQuery.docs[0].id,
        });
      }
    }
  } catch (e) {
    console.warn("Build time fetch fallback:", e);
  }

  return (
    <div className="p-4 md:p-6 max-w-[1600px] mx-auto">
      <IncidentInvestigationClient
        incident={incident}
        timelineEvents={timelineEvents}
        aiAnalysis={aiAnalysis}
      />
    </div>
  );
}
