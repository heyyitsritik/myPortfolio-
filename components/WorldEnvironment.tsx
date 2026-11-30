
export default function WorldEnvironment() {
  return (
    <div className="world-environment" aria-hidden="true">
      <div className="world-atmosphere" />
      <div className="world-horizon" />

      <div className="world-landscape">
        <span className="world-island island-one" />
        <span className="world-island island-two" />
        <span className="world-island island-three" />
      </div>

      <div className="world-motion">
        <span className="world-wave wave-one" />
        <span className="world-wave wave-two" />
        <span className="world-wave wave-three" />
      </div>

      <div className="world-details">
        <span className="world-detail detail-one" />
        <span className="world-detail detail-two" />
        <span className="world-detail detail-three" />
        <span className="world-detail detail-four" />
      </div>
    </div>
  );
}
