import {
    faAws,
    faDocker,
    faGithub,
    faGitAlt,
    faJs,
    faLinux,
    faNodeJs,
    faPython,
    faReact,
} from "@fortawesome/free-brands-svg-icons";
import {
    faBolt,
    faBrain,
    faCloud,
    faCode,
    faCubes,
    faDatabase,
    faGlobe,
    faKey,
    faLanguage,
    faLayerGroup,
    faLock,
    faNetworkWired,
    faRobot,
    faRocket,
    faServer,
    faSitemap,
    faTerminal,
} from "@fortawesome/free-solid-svg-icons";

const data = {
    skills: [
        {
            name: "Languages",
            content: [
                { name: "Python", icon: faPython },
                { name: "TypeScript", icon: faCode },
                { name: "JavaScript", icon: faJs },
                { name: "SQL", icon: faDatabase },
            ],
        },
        {
            name: "Frontend",
            content: [
                { name: "React", icon: faReact },
                { name: "Material UI (MUI)", icon: faLayerGroup },
            ],
        },
        {
            name: "Backend & APIs",
            content: [
                { name: "Node.js", icon: faNodeJs },
                { name: "Express.js", icon: faServer },
                { name: "REST APIs", icon: faNetworkWired },
                { name: "GraphQL", icon: faSitemap },
                { name: "JWT Auth", icon: faKey },
            ],
        },
        {
            name: "Databases",
            content: [
                { name: "PostgreSQL", icon: faDatabase },
            ],
        },
        {
            name: "DevOps & Tools",
            content: [
                { name: "Docker", icon: faDocker },
                { name: "Docker Compose", icon: faCubes },
                { name: "Git", icon: faGitAlt },
                { name: "GitHub", icon: faGithub },
                { name: "GitHub Actions", icon: faBolt },
                { name: "CI/CD", icon: faRocket },
                { name: "Linux", icon: faLinux },
            ],
        },
        {
            name: "Cloud",
            content: [
                { name: "AWS Fundamentals", icon: faAws },
                { name: "EC2", icon: faServer },
                { name: "S3", icon: faCloud },
                { name: "IAM", icon: faLock },
            ],
        },
        {
            name: "AI / ML",
            content: [
                { name: "ML Fundamentals", icon: faBrain },
                { name: "Claude Code", icon: faTerminal },
                { name: "Ollama", icon: faRobot },
            ],
        },
        {
            name: "Human Languages",
            content: [
                { name: "Tamil", icon: faLanguage },
                { name: "English", icon: faGlobe },
            ],
        },
    ],
};

export default data;
