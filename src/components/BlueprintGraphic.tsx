const BlueprintGraphic = () => (
  <svg className="blueprint-graphic" viewBox="0 0 720 720" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M45 615H675M75 75V675M645 45V675" opacity=".36" />
      <path d="M165 120H570V525H165z" opacity=".28" />
      <path d="M240 195H495V450H240z" opacity=".42" />
      <path d="M165 120l75 75m330-75-75 75M165 525l75-75m330 75-75-75" opacity=".38" />
      <path d="M75 600l90-75 75-75 128-128 127-127 75-75 75-45" opacity=".55" />
      <circle cx="368" cy="322" r="126" opacity=".25" />
      <circle cx="368" cy="322" r="72" opacity=".4" />
      <path d="M368 120v405M165 322h405" opacity=".35" />
      <path d="M105 630h90m330 0h90M105 652h45m420 0h45" opacity=".5" />
      <path d="M600 140h42v42h-42zM94 500h42v42H94z" opacity=".7" />
    </g>
    <g fill="currentColor">
      <circle cx="368" cy="322" r="4" />
      <circle cx="240" cy="450" r="3" />
      <circle cx="495" cy="195" r="3" />
      <rect x="72" y="72" width="6" height="6" />
      <rect x="642" y="42" width="6" height="6" />
    </g>
    <g className="blueprint-labels" fill="currentColor" stroke="none">
      <text x="500" y="188">APP</text>
      <text x="500" y="212">WEB</text>
      <text x="500" y="236">API</text>
      <text x="500" y="260">DATA</text>
      <text x="500" y="284">CLOUD</text>
      <text x="92" y="690">SYSTEM ARCHITECTURE / 2026</text>
    </g>
  </svg>
);

export default BlueprintGraphic;
