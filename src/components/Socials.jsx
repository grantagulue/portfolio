import Link from "next/link";

import { FaGithub, FaLinkedin, FaYoutube, FaTwitter } from "react-icons/fa";

const socials = [
	{ icon: <FaGithub />, path: "github.com/grantagulue" },
	{ icon: <FaLinkedin />, path: "linkedin.com/grant-ifeanyi" },
	{ icon: <FaYoutube />, path: "" },
	{ icon: <FaTwitter />, path: "x.com/granttXIV" },
];

const Socials = ({ containerStyles, iconStyles }) => {
	return (
		<div className={containerStyles}>
			{socials.map((item, index) => {
				return (
					<Link key={index} href={item.path} className={iconStyles}>
						{item.icon}
					</Link>
				);
			})}
		</div>
	);
};

export default Socials;
