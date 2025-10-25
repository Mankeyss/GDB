import GameCard from "@/components/gamecard";

export default function Home() {
  return (
    <div className="mt-2 pl-2 pr-2">
      <div>
        <p className="text-xl mb-5">Top picks</p>
        <div className="flex items-center justify-baseline gap-2">
          <GameCard title="a" year={203} />
        </div>
      </div>
    </div>
  );
}
