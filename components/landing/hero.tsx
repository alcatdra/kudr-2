import Image from "next/image";
import styles from "./hero.module.css";

type HeroProps = {
  onOpenLeadModal: () => void;
};

const questions = [
  "Вы хотите быть спокойны, когда ребёнок находится в бассейне?",
  "Хотите видеть, как он преодолевает страх и становится смелее?",
  "Хотите, чтобы спорт формировал характер, а не только мышцы?",
];

export function Hero({ onOpenLeadModal }: HeroProps) {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <span className={`eyebrow ${styles.eyebrow} fade-up`}>
            Детская школа плавания
          </span>

          <h1 className={`${styles.title} fade-up-delay`}>
            Ваш ребёнок готов чувствовать себя уверенно в воде?
          </h1>

          <p className={`${styles.subtitle} fade-up-delay`}>
            Безопасное обучение плаванию с системой прогресса и поддержкой
            тренера
          </p>

          <div className={`${styles.questionList} fade-up-delay-2`}>
            {questions.map((question) => (
              <p className={styles.question} key={question}>
                {question}
              </p>
            ))}
          </div>

          <div className={`${styles.ctaRow} fade-up-delay-2`}>
            <button
              className={`primary-button ${styles.ctaButton}`}
              onClick={onOpenLeadModal}
              type="button"
            >
              Оставить заявку
            </button>
          </div>
        </div>

        <div className={`${styles.visual} fade-up-delay`}>
          <div className={styles.visualGlow} aria-hidden="true" />
          <div className={`${styles.visualFrame} surface-card`}>
            <div className={styles.imageWrap}>
              <Image
                alt="Ребёнок на тренировке в бассейне"
                className={styles.image}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 48vw"
                src="/images/photo.png"
              />
            </div>

            <div className={styles.badgeTop} aria-hidden="true">
              <span className={styles.badgeDot} />
              <span className={styles.badgeLine} />
            </div>

            <div className={styles.badgeBottom} aria-hidden="true">
              <span className={styles.metricValue}>01</span>
              <div className={styles.metricStack}>
                <span className={styles.metricBar} />
                <span className={styles.metricBarWide} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
