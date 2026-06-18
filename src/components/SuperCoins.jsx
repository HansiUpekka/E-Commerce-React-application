import { useCart } from '../context/CartContext';
import { calculateSuperCoins } from '../data/products';
import styles from './SuperCoins.module.css';

const TIER_RULES = [
  { threshold: 500, coins: 60, label: 'Platinum', color: '#a78bfa' },
  { threshold: 300, coins: 35, label: 'Gold', color: '#f59e0b' },
  { threshold: 200, coins: 25, label: 'Silver', color: '#94a3b8' },
  { threshold: 100, coins: 10, label: 'Bronze', color: '#f97316' },
];

function getNextMilestone(total) {
  for (const tier of TIER_RULES) {
    if (total < tier.threshold) {
      return { needed: tier.threshold - total, label: tier.label, coins: tier.coins };
    }
  }
  return null;
}

export default function SuperCoins() {
  const { total } = useCart();
  const coins = calculateSuperCoins(total);
  const nextMilestone = getNextMilestone(total);

  // Determine progress to next milestone
  const milestones = [100, 200, 300, 500];
  const nextThreshold = milestones.find((m) => total < m) || milestones[milestones.length - 1];
  const prevThreshold = milestones[milestones.indexOf(nextThreshold) - 1] || 0;
  const progress = Math.min(
    100,
    ((total - prevThreshold) / (nextThreshold - prevThreshold)) * 100
  );

  return (
    <section className={styles.section} id="super-coins-section" aria-label="Super Coins">
      <div className={styles.header}>
        <h2 className={styles.title}>
          <span className={styles.titleIcon}>🪙</span>
          Super Coins
        </h2>
      </div>

      <div className={styles.card}>
        {/* Animated coin display */}
        <div className={styles.coinsDisplay}>
          <div className={`${styles.coinBadge} ${coins > 0 ? styles.coinBadgeActive : ''}`}>
            <span className={styles.coinIcon}>🪙</span>
            <span className={styles.coinValue}>{coins}</span>
          </div>
          <div className={styles.coinInfo}>
            {total === 0 ? (
              <p className={styles.coinMsg}>Add items to start earning Super Coins!</p>
            ) : coins === 0 ? (
              <p className={styles.coinMsg}>
                Spend <strong className={styles.highlight}>${100 - total}</strong> more to earn your first
                <strong className={styles.highlight}> 10 Super Coins</strong>!
              </p>
            ) : (
              <p className={styles.coinMsg}>
                🎉 You will earn{' '}
                <strong className={styles.highlight}>{coins} Super Coins</strong>
                {' '}with this purchase!
              </p>
            )}

            {nextMilestone && total > 0 && (
              <p className={styles.nextTier}>
                Spend <strong>${nextMilestone.needed.toFixed(2)}</strong> more to reach{' '}
                <span className={styles.tierLabel} style={{ color: TIER_RULES.find(t => t.label === nextMilestone.label)?.color }}>
                  {nextMilestone.label}
                </span>{' '}tier &amp; earn <strong>{nextMilestone.coins} coins</strong>!
              </p>
            )}
          </div>
        </div>

        {/* Progress bar */}
        {total > 0 && (
          <div className={styles.progressSection}>
            <div className={styles.progressLabels}>
              <span>${prevThreshold}</span>
              <span>${nextThreshold}</span>
            </div>
            <div className={styles.progressBar} role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
              <div className={styles.progressFill} style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        {/* Tier cards */}
        <div className={styles.tiers}>
          {TIER_RULES.slice().reverse().map((tier) => (
            <div
              key={tier.label}
              className={`${styles.tier} ${total >= tier.threshold ? styles.tierEarned : ''}`}
              style={{ '--tier-color': tier.color }}
            >
              <span className={styles.tierIcon}>🪙</span>
              <span className={styles.tierName}>{tier.label}</span>
              <span className={styles.tierCoins}>{tier.coins}</span>
              <span className={styles.tierThreshold}>${tier.threshold}</span>
            </div>
          ))}
        </div>

        {/* Rule explanation */}
        <div className={styles.rule}>
          <span className={styles.ruleIcon}>ℹ️</span>
          <p>Earn <strong>10 Super Coins</strong> for every <strong>$100</strong> spent. Coins scale with your total!</p>
        </div>
      </div>
    </section>
  );
}
