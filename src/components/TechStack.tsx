import React from "react";
import { Heading } from "./Heading";
import * as Si from "react-icons/si"; 
import {
  LuCloud, LuBox, LuSettings2, LuShieldCheck, LuScanLine,
  LuDatabase, LuBraces, LuTerminal
} from "react-icons/lu";

type IconComp = React.ComponentType<{ size?: number; className?: string }>;

type Item = {
  title: string;
  iconKey?: keyof typeof Si | string; 
  fallback: IconComp;                 
};

type Group = {
  label: string;
  items: Item[];
};

const groups: Group[] = [
  {
    label: "Cloud & DevOps",
    items: [
      { title: "AWS",       iconKey: "SiAmazonaws",    fallback: LuCloud },
      { title: "Azure",     iconKey: "SiMicrosoftazure", fallback: LuCloud },
      { title: "GCP",       iconKey: "SiGooglecloud",  fallback: LuCloud },
      { title: "Docker",    iconKey: "SiDocker",       fallback: LuBox },
      { title: "Terraform", iconKey: "SiTerraform",    fallback: LuSettings2 },
    ],
  },
  {
    label: "GRC Tools",
    items: [
      { title: "OneTrust",    iconKey: "SiOnetrust",     fallback: LuShieldCheck },
      { title: "RSA Archer",  iconKey: "SiRsa",          fallback: LuShieldCheck }, 
      { title: "ServiceNow",  iconKey: "SiServicenow",   fallback: LuShieldCheck },
      { title: "Vanta",       iconKey: "SiVanta",        fallback: LuShieldCheck },       
      { title: "LogicGate",   iconKey: "SiLogicgate",    fallback: LuShieldCheck }, 
      { title: "AuditBoard",  iconKey: "SiAuditboard",   fallback: LuShieldCheck }, 
    ],
  },
  {
    label: "Security Tools",
    items: [
      { title: "Splunk",              iconKey: "SiSplunk",             fallback: LuScanLine },
      { title: "Nessus",              iconKey: "SiNessus",             fallback: LuScanLine }, 
      { title: "Qualys",              iconKey: "SiQualys",             fallback: LuScanLine },
      { title: "Microsoft Defender",  iconKey: "SiMicrosoftdefender",  fallback: LuShieldCheck },
      { title: "Sigma",               iconKey: "SiSigma",              fallback: LuShieldCheck },   
      { title: "SecurityScorecard",   iconKey: "SiSecurityscorecard",  fallback: LuShieldCheck }, 
    ],
  },
  {
    label: "Languages",
    items: [
      { title: "Python",     iconKey: "SiPython",    fallback: LuBraces },
      { title: "SQL",                           fallback: LuDatabase },
      { title: "JavaScript", iconKey: "SiJavascript", fallback: LuBraces },
      { title: "Bash",       iconKey: "SiGnubash",    fallback: LuTerminal },
    ],
  },
];

const getIcon = (key: Item["iconKey"], fallback: IconComp): IconComp => {
  if (!key) return fallback;

  const Comp = (Si as any)[key] as IconComp | undefined;
  return Comp ?? fallback;
};

export const TechStack = () => {
  return (
    <div>
      <Heading
        as="h2"
        className="font-black text-lg md:text-lg lg:text-lg mt-20 mb-4"
      >
        Tech Stack
      </Heading>

      <div className="space-y-8">
        {groups.map((group) => (
          <div key={group.label}>
            <h3 className="mb-3 text-sm font-semibold text-gray-600">{group.label}</h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6">
              {group.items.map(({ title, iconKey, fallback }) => {
                const Icon = getIcon(iconKey, fallback);
                return (
                  <div key={title} className="flex flex-col items-center text-gray-700">
                    <Icon size={40} className="opacity-90" />
                    <span className="mt-2 text-xs text-center">{title}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
