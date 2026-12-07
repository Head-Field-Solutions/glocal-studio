import React from "react";

import { Animate } from "@/components/common";
import { useDevice } from '@/context/DeviceContext';

import * as styles from "./WhyChooseUsBox.module.scss";

function WhyChooseUsBox(props) {
	const { whyChooseUsContent } = props;
	const { isMobile } = useDevice();

	return (
		<div className={styles.whyChooseUsBoxContainer}>
			{
				whyChooseUsContent.map((box, index) => (
					<Animate.FadeUp
						className={styles.whyChooseUsBox}
						key={index}
						delay={`${index * 80}ms`}
					>	
						<div className={styles.cardHeader}>
							<img
								src={box.image}
								alt={box.title}
								className={styles.icon}
							/>
							<div className={styles.title}>
								{box.title}
							</div>
						</div>
						<div className={styles.content}>
							{box.content}
						</div>
						{!isMobile && box.usps && (
							<ul className={styles.uspList}>
								{box.usps.map((usp, uspIdx) => (
									<li key={uspIdx} className={styles.uspItem}>
										<img
											src={require("../../assets/images/service-details/tick-icon.png")}
											alt=""
											className={styles.tickIcon}
										/>
										<span>{usp}</span>
									</li>
								))}
							</ul>
						)}
					</Animate.FadeUp>
				))
			}
		</div>
	);
}

export default WhyChooseUsBox;
