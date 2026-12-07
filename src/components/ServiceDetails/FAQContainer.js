import React, { useState } from "react";
import cx from "classnames";

import { Animate, ColorfulText } from "@/components/common";

import * as styles from "./FAQContainer.module.scss";

function FAQContainer(props) {
	const { faqContent } = props;
	const [openIndex, setOpenIndex] = useState(0);

	const handleToggle = (index) => {
		setOpenIndex(prev => (prev === index ? null : index));
	};

	if (!faqContent || faqContent.length === 0) return null;

	return (
		<div className={styles.faqList}>
			{faqContent.map((item, index) => {
				const isOpen = openIndex === index;
				return (
					<Animate.FadeUp
						key={item.id}
						delay={`${index * 80}ms`}
						className={cx(styles.faqItem, { [styles.active]: isOpen })}
					>
						<button
							type="button"
							className={styles.faqHeader}
							onClick={() => handleToggle(index)}
							aria-expanded={isOpen}
						>
							<span className={styles.faqNumber}>
								{isOpen ? (
									<ColorfulText className={styles.activeNumber}>
										0{item.id}.
									</ColorfulText>
								) : (
									<span>0{item.id}.</span>
								)}
							</span>
							<span className={styles.faqTitle}>{item.title}</span>
							<span className={styles.faqToggleIcon} aria-hidden="true">
								<svg
									width="16"
									height="16"
									viewBox="0 0 16 16"
									fill="none"
									xmlns="http://www.w3.org/2000/svg"
									className={cx(styles.toggleSvg, { [styles.rotated]: isOpen })}
								>
									<path
										d="M8 2V14M2 8H14"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
									/>
								</svg>
							</span>
						</button>
						<div
							className={cx(styles.faqCollapse, { [styles.show]: isOpen })}
						>
							<div className={styles.faqBody}>
								<p className={styles.faqContentText}>{item.content}</p>
							</div>
						</div>
					</Animate.FadeUp>
				);
			})}
		</div>
	);
}

export default FAQContainer;
