import { useReveal } from "../hooks/useReveal";
import Hero from "../Components/Hero";
import WeightOfQuality from "../Components/WeightOfQuality";
import FeaturedCollections from "../Components/FeaturedCollections";
import Heritage from "../Components/Heritage";
import Newsletter from "../Components/Newsletter";

export default function Home() {
  useReveal();

  return (
    <>
      <Hero />
      <div className="reveal">
        <WeightOfQuality />
      </div>
      <div className="reveal">
        <FeaturedCollections />
      </div>
      <div className="reveal">
        <Heritage />
      </div>
      <div className="reveal">
        <Newsletter />
      </div>
    </>
  );
}
