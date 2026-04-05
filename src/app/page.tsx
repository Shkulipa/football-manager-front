import { PaddingContainer } from '@/containers';
import styles from './page.module.scss';

export default function Home() {
	const description = [
		"Welcome to the captivating world of football management in our game 'Master of Football'! Become a true strategist and leader of your football club, where every decision you make matters. From building and assembling your team to devising tactics on the field - you are in complete control.",
		"Construct your club from the ground up, choosing the best players, making lucrative deals in the transfer market, and developing the infrastructure of your stadium. Manage the club's finances, negotiate with sponsors, and climb your team up the league rankings.",
		'On the field, every match is a strategic battle. Choose your formation, define your playing style, and react to events in real-time. Discover the unique abilities of your players and create your unbeatable team.',
		'Make tactical substitutions, monitor player conditions, and make crucial decisions that can impact the outcome of the match. Your mastery of team management will determine success in leagues, cups, and global competitions.',
		'Train your players, enhance their skills, and build a cohesive team of like-minded individuals. Be prepared for challenges, build your football empire, and prove that you are a true master of football management!'
	];

	return (
		<PaddingContainer className={styles.page}>
			<section className={styles.hero}>
				<div className={styles.scoreboard}>
					<span className={styles.scoreTitle}>Demo</span>
				</div>

				<div className={styles.contentStack}>
					<div className={styles.videoColumn}>
						<div className={styles.videoCaption}>Arcade Broadcast</div>
						<div className={styles.videoFrame}>
							<div className={styles.videoInner}>
								<iframe
									className={styles.video}
									src="https://www.youtube.com/embed/3MMVkBe5eXw"
									title="Master Of Football trailer"
									allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
									referrerPolicy="strict-origin-when-cross-origin"
									allowFullScreen
								/>
							</div>
						</div>
					</div>

					<div className={styles.descriptionBlock}>
						{description.map(text => (
							<p key={text} className={styles.descriptionParagraph}>
								{text}
							</p>
						))}
					</div>
				</div>
			</section>
		</PaddingContainer>
	);
}
