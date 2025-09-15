import Feed from "@/components/Feed";
import PublishPost from "@/components/PublishPost";

export default function Home() {
  return (
    <main className="flex flex-col">
      <PublishPost/>
      <Feed />
    </main>
  );
}
