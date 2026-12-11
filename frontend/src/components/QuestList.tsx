import type { SideQuest } from "../client/sideQuests";
import Loader from "./Loader";
import styles from "./QuestList.module.css";
import ResultsEmpty from "./ResultsEmpty";

interface QuestListProps {
  quests: SideQuest[];
  isLoading?: boolean;
}

export default function QuestList({
  quests,
  isLoading = false,
}: QuestListProps) {
  if (isLoading) {
    return <Loader />;
  }

  if (quests.length === 0 || quests === undefined) {
    return <ResultsEmpty />;
  }

  return (
    <ul className={styles.list}>
      {quests.map((quest) => {
        const location = [
          quest.destination?.name,
          quest.destination?.country?.name,
        ]
          .filter(Boolean)
          .join(", ");

        return (
          <li key={quest.id} className={styles.card}>
            <div className={styles.body}>
              {location && <p className={styles.location}>{location}</p>}
              <h3 className={styles.title}>{quest.name}</h3>
              {quest.description && (
                <p className={styles.description}>{quest.description}</p>
              )}

              {quest.categories && quest.categories.length > 0 && (
                <ul className={styles.categories}>
                  {quest.categories.map((category) => (
                    <li key={category.id} className={styles.category}>
                      {category.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
