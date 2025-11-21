import WaterImpact from "./WaterImpact";
import MicroplasticImpact from "./MicroplasticImpact";
import LaborImpact from "./LaborImpact";

function ImpactReveal({ impacts, selectedGarments }) {
  const hasLaborData = Object.keys(impacts.byCountry).length > 0;

  return (
    <div>
      <WaterImpact impacts={impacts} />
      {impacts.hasSynthetics && <MicroplasticImpact impacts={impacts} />}
      {hasLaborData && <LaborImpact impacts={impacts} />}
    </div>
  );
}

export default ImpactReveal;
