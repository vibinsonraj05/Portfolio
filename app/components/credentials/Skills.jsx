import {
  FiActivity, FiAlertCircle, FiArchive, FiBox, FiCloud, FiCode,
  FiCrosshair, FiDatabase, FiFileText, FiGitBranch, FiGlobe, FiGrid, FiKey,
  FiLayers, FiLock, FiMail, FiMonitor, FiRepeat, FiSearch, FiServer, FiShield,
  FiTerminal, FiTool, FiUserCheck, FiUsers, FiWifi,
} from "react-icons/fi";
import { FaAws, FaWindows } from "react-icons/fa";
import SkillsDisclosure from "./SkillsDisclosure";
import {
  SiAnydesk, SiApachemaven, SiBurpsuite, SiCisco, SiCss, SiDocker, SiExpress,
  SiGit, SiGithub, SiGnubash, SiHibernate, SiHtml5, SiJavascript, SiJsonwebtokens,
  SiLinux, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiOpenvpn, SiPostgresql,
  SiPostman, SiPython, SiReact, SiSplunk, SiSpringboot, SiTailwindcss, SiTypescript,
  SiWireshark,
} from "react-icons/si";

const skills = [
  ["Languages & Shells", FiCode, [
    ["Python", SiPython], ["JavaScript", SiJavascript], ["TypeScript", SiTypescript],
    ["SQL", FiDatabase], ["Bash", SiGnubash], ["PowerShell", FiTerminal], ["Linux Shell", SiLinux],
  ]],
  ["Frontend", FiLayers, [
    ["React.js", SiReact], ["Next.js", SiNextdotjs], ["HTML5", SiHtml5],
    ["CSS3", SiCss], ["Tailwind CSS", SiTailwindcss],
  ]],
  ["Backend & APIs", FiServer, [
    ["Node.js", SiNodedotjs], ["Express.js", SiExpress], ["Spring Boot", SiSpringboot],
    ["Hibernate", SiHibernate], ["Maven", SiApachemaven], ["REST APIs", FiGitBranch],
    ["JWT", SiJsonwebtokens], ["Postman", SiPostman],
  ]],
  ["Databases", FiDatabase, [
    ["MongoDB", SiMongodb], ["MySQL", SiMysql], ["PostgreSQL", SiPostgresql],
  ]],
  ["Cloud & DevOps", FiCloud, [
    ["Git", SiGit], ["GitHub", SiGithub], ["Docker", SiDocker], ["AWS", FaAws],
    ["EC2", FiServer], ["S3", FiBox], ["VPC", FiLayers], ["AWS CLI", FiTerminal],
    ["Security Groups", FiShield], ["CloudWatch", FiActivity], ["CloudTrail", FiFileText],
  ]],
  ["Networking", FiWifi, [
    ["Wireshark", SiWireshark], ["Nmap", FiCrosshair], ["Cisco VPN", SiCisco],
    ["OpenVPN", SiOpenvpn], ["TCP/IP", FiWifi], ["DNS", FiGlobe], ["HTTP/HTTPS", FiLock],
  ]],
  ["Security & Identity", FiShield, [
    ["Burp Suite", SiBurpsuite], ["Active Directory", FiUsers], ["IAM", FiKey],
    ["MFA", FiUserCheck], ["Antivirus", FiShield],
  ]],
  ["Security Operations", FiActivity, [
    ["Splunk", SiSplunk], ["Wazuh", FiShield], ["Log Analysis", FiSearch],
    ["SIEM", FiActivity], ["EDR", FiMonitor], ["Incident Response", FiAlertCircle],
    ["Threat Hunting", FiCrosshair],
  ]],
  ["Systems & IT Support", FiMonitor, [
    ["Windows", FaWindows], ["Linux", SiLinux], ["Hardware & Software Troubleshoot", FiTool],
    ["Remote Desktop (RDP)", FiMonitor], ["AnyDesk", SiAnydesk], ["PuTTY", FiTerminal],
    ["ServiceNow", FiArchive], ["ITIL Processes", FiRepeat],
  ]],
  ["Productivity", FiUsers, [["Outlook", FiMail], ["Teams", FiUsers], ["Excel", FiGrid]]],
];

function renderSkillGroup([label, Icon, items]) {
  return (
    <div className="skill-row" key={label}>
      <h3><Icon aria-hidden="true" /> {label}</h3>
      <ul className="skill-badges" role="list">
        {items.map(([item, Technology]) => (
          <li key={item}><Technology aria-hidden="true" />{item}</li>
        ))}
      </ul>
    </div>
  );
}

const previewEnd = skills.findIndex(([label]) => label === "Security & Identity") + 1;

export default function Skills() {
  return (
    <section id="skills" className="paired-panel">
      <div className="credential-board skills-board">
        <div className="board-heading"><span><FiCode aria-hidden="true" /></span><h2 id="skills-title">Technical Skills</h2></div>
        <SkillsDisclosure preview={skills.slice(0, previewEnd).map(renderSkillGroup)} more={skills.slice(previewEnd).map(renderSkillGroup)} />
      </div>
    </section>
  );
}
