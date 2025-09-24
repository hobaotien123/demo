import type { MetaFunction, LinksFunction } from "@remix-run/node";
import { FlexLayoutDemo } from "~/components/FlexLayoutDemo";

export const meta: MetaFunction = () => {
  return [
    { title: "Turborepo + RemixJS Demo" },
    { name: "description", content: "Welcome to Turborepo with RemixJS!" },
  ];
};

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <FlexLayoutDemo />
    </div>
  );
}
