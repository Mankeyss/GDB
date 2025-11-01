import Feed from "@/components/feed";

export default function Home() {
  return (
    <div className="mt-2 pl-2 pr-2">
      <div>
        <p className="text-xl mb-5">Popular games</p>
        <div>
          <Feed />
        </div>
      </div>
    </div>
  );
}
