import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

export default function SectionHeader({icon, title}) {
  return (
    <div className="inline-block gap-2 px-4 py-2 border border-violet-primary bg-violet-primary text-sm rounded-full text-purple-light font-medium mb-4">
      <FontAwesomeIcon icon={icon} className="mr-2" />
      {title}
    </div>
  );
}
