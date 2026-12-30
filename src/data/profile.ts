export type ProjectLink = { label: string; href: string };

export type Project = {
	period: string;
	title: string;
	role: string;
	company: string;
	client?: string;
	links?: ProjectLink[];
};

export type ProjectGroup = { id: string; title: string; projects: Project[] };

export const email = "hi@sethvanwieringen.eu";

export const profiles = [
	{ label: "GitHub", href: "https://github.com/thesethtruth" },
	{ label: "LinkedIn", href: "https://www.linkedin.com/in/seth-van-wieringen/" },
	{ label: "CV", href: "/CV-SethvanWieringen.pdf" },
];

export const businessDetails = [
	{ label: "KvK", value: "99644398" },
	{ label: "VAT ID", value: "NL005402474B27" },
	{ label: "IBAN", value: "NL 13 KNAB 0780938135" },
	{ label: "BIC", value: "KNAB NL 2H" },
];

export const projectGroups: ProjectGroup[] = [
	{
		id: "transformation",
		title: "Digital & AI transformation",
		projects: [
			{
				period: "2025–2026",
				title: "AI Development team",
				role: "Team leader",
				company: "Witteveen+Bos",
			},
			{
				period: "2024–2026",
				title: "Company-wide AI adoption programme",
				role: "Founder and programme lead",
				company: "Witteveen+Bos",
			},
			{
				period: "2021–2023",
				title: "HOLON, a simulator for local energy systems",
				role: "Architect and developer",
				company: "Witteveen+Bos",
				links: [{ label: "Code", href: "https://github.com/Zenmo/Holon-webapp" }],
			},
			{
				period: "2018–2021",
				title: "Digital quality management for solar construction",
				role: "Project and quality manager",
				company: "BPR Solar",
			},
		],
	},
	{
		id: "energy",
		title: "Energy consulting",
		projects: [
			{
				period: "2025",
				title: "Prioritising energy infrastructure (pMIEK)",
				role: "Architect and lead developer",
				company: "Witteveen+Bos",
				client: "the Province of Zuid-Holland",
				links: [{ label: "Code", href: "https://github.com/witteveenbos/TIP" }],
			},
			{
				period: "2025",
				title: "Cable pooling under cost uncertainty",
				role: "Co-author",
				company: "Sustainable Energy, Grids and Networks",
				links: [{ label: "Paper", href: "https://doi.org/10.1016/j.segan.2025.101971" }],
			},
			{
				period: "2024",
				title: "CO₂-free electricity system in 2035",
				role: "Lead modeller",
				company: "Witteveen+Bos",
				client: "the National Program Energy",
				links: [
					{
						label: "Report",
						href: "https://www.rijksoverheid.nl/documenten/rapporten/2024/08/31/elektriciteitsmix-en-marktdynamiek-in-2035-co2-vrij-elektriciteitssysteem",
					},
				],
			},
			{
				period: "2023",
				title: "Comparison of national energy system studies",
				role: "Analyst",
				company: "Witteveen+Bos",
				client: "the National Program Energy",
				links: [
					{
						label: "Report",
						href: "https://www.rijksoverheid.nl/documenten/rapporten/2023/07/03/bijlage-7-ii-vergelijkende-analyse-systeemstudies-scenario-analyses-quintel-witteveen-bos",
					},
				],
			},
			{
				period: "2022",
				title: "Scenario study on nuclear energy",
				role: "Lead modeller",
				company: "Witteveen+Bos",
				client: "the Ministry of Climate",
				links: [
					{
						label: "Report",
						href: "https://www.tweedekamer.nl/downloads/document?id=2022D37754",
					},
				],
			},
		],
	},
];

export const affiliations = [
	{
		role: "Sector Lead Energy System",
		organization: "Klimaat en Energie Koepel (KEK)",
		href: "https://klimaatenergiekoepel.nl/",
		description: "A network of 1000+ young professionals in energy and climate.",
	},
	{
		role: "Guest lecturer",
		organization: "University of Twente",
		href: "https://www.utwente.nl/en/education/",
		description: "Energy system modelling for the MSc course Energy Systems Integration, since 2024.",
		extra: {
			label: "PyPSA workshop",
			href: "https://thesethtruth.github.io/esi-course-utwente/intro.html",
		},
	},
];
