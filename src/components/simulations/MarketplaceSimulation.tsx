import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Apple, Droplets, Radio, BookOpen, RotateCcw, ShoppingBag, AlertTriangle, CheckCircle2, Coins } from 'lucide-react';
import ZoriCharacter from '../character/ZoriCharacter';

interface MarketItem {
  id: string;
  name: string;
  price: number;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const MARKET_ITEMS: MarketItem[] = [
  { id: 'food', name: 'Food', price: 30, description: 'Essential nourishment for energy', icon: Apple },
  { id: 'water', name: 'Water', price: 10, description: 'Clean drinking water for survival', icon: Droplets },
  { id: 'device', name: 'Communication Device', price: 45, description: 'Helps contact and understand humans', icon: Radio },
  { id: 'book', name: 'Educational Book', price: 25, description: 'Contains recorded human knowledge', icon: BookOpen },
];

const STARTING_BALANCE = 100;

interface MarketplaceSimulationProps {
  onComplete: () => void;
}

export default function MarketplaceSimulation({ onComplete }: MarketplaceSimulationProps) {
  const [balance, setBalance] = useState(STARTING_BALANCE);
  const [purchasedIds, setPurchasedIds] = useState<string[]>([]);
  const [warningMsg, setWarningMsg] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const [lastSpent, setLastSpent] = useState<{ amount: number; key: number } | null>(null);

  const totalSpent = STARTING_BALANCE - balance;
  const totalCatalogCost = MARKET_ITEMS.reduce((sum, item) => sum + item.price, 0);
  const balancePercent = Math.round((balance / STARTING_BALANCE) * 100);

  const handleBuy = (item: MarketItem) => {
    if (purchasedIds.includes(item.id)) return;
    if (balance < item.price) {
      setWarningMsg(
        `Zori, your available money is limited. You have ${balance} EC left, which is not enough for ${item.name} (${item.price} EC). You cannot purchase everything with your current balance!`
      );
      return;
    }
    setWarningMsg(null);
    setPurchasedIds((prev) => [...prev, item.id]);
    setBalance((prev) => prev - item.price);
    setLastSpent({ amount: item.price, key: Date.now() });
  };

  const handleTryBuyAll = () => {
    setWarningMsg(
      `Zori, your available money is limited. Buying all four items costs ${totalCatalogCost} EC, but you only have ${STARTING_BALANCE} EC. That is a difference of ${totalCatalogCost - STARTING_BALANCE} EC — this is why humans use budgeting and face opportunity cost!`
    );
  };

  const handleReset = () => {
    setBalance(STARTING_BALANCE);
    setPurchasedIds([]);
    setWarningMsg(null);
    setShowSummary(false);
    setLastSpent(null);
  };

  const getSpendingInsight = () => {
    if (purchasedIds.length === 0) {
      return 'You saved all 100 EC! Keeping money unspent means you have full reserves for future needs, though you did not acquire any supplies today.';
    }
    if (balance === 0) {
      return 'You spent every single Earth Credit (0 EC remaining). You maximized your items today, but you have no savings left for unexpected future needs.';
    }
    if (balance >= 25) {
      return `You balanced your needs and saved ${balance} EC! Leaving some money unspent gives Zori a safety reserve while still getting important items.`;
    }
    return `You bought ${purchasedIds.length} items and kept ${balance} EC in savings. Every choice meant giving up another item — that trade-off is called opportunity cost.`;
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-5">
      {/* Header & Animated Balance */}
      <div className="glass-panel p-4 sm:p-5 space-y-3 border-fc-warning/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ZoriCharacter
              expression={warningMsg ? 'confused' : showSummary ? 'happy' : 'curious'}
              size="sm"
            />
            <div>
              <h3 className="font-heading font-bold text-lg text-fc-text">Earth Marketplace</h3>
              <p className="text-xs text-fc-text-secondary">
                Fictional educational currency (EC) • Total cost of all items: {totalCatalogCost} EC
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative px-4 py-2 rounded-xl bg-fc-warning/10 border border-fc-warning/30 text-right">
              <span className="text-xs text-fc-text-secondary block">Remaining Balance</span>
              <motion.span
                key={balance}
                initial={{ scale: 1.18 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                className="font-heading font-bold text-xl text-fc-warning flex items-center justify-end gap-1.5"
              >
                <Coins className="w-4 h-4" />
                {balance} EC
              </motion.span>

              {/* Floating deduction popup */}
              <AnimatePresence>
                {lastSpent && (
                  <motion.span
                    key={lastSpent.key}
                    initial={{ opacity: 1, y: 0 }}
                    animate={{ opacity: 0, y: -24 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9 }}
                    className="absolute -top-2 right-2 text-xs font-heading font-bold text-red-400 pointer-events-none"
                  >
                    -{lastSpent.amount} EC
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            <motion.button
              whileHover={{ rotate: -90 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.2 }}
              onClick={handleReset}
              className="btn-ghost p-2.5 border border-white/10"
              title="Restart simulation"
              aria-label="Restart marketplace simulation"
            >
              <RotateCcw className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Live Budget Meter & Zori's Satchel */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/5">
          <div className="flex-1">
            <div className="flex justify-between text-[11px] text-fc-text-secondary mb-1">
              <span>Budget Remaining</span>
              <span>{balancePercent}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                animate={{ width: `${balancePercent}%` }}
                transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                className={`h-full rounded-full ${
                  balancePercent > 40 ? 'bg-fc-success' : balancePercent > 15 ? 'bg-fc-warning' : 'bg-red-400'
                }`}
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5 min-h-[32px]">
            <span className="text-[11px] text-fc-text-secondary mr-1">Zori&apos;s Bag:</span>
            <AnimatePresence>
              {purchasedIds.length === 0 ? (
                <span className="text-[11px] text-fc-text-secondary/60 italic">Empty</span>
              ) : (
                purchasedIds.map((pid) => {
                  const found = MARKET_ITEMS.find((i) => i.id === pid);
                  if (!found) return null;
                  const BagIcon = found.icon;
                  return (
                    <motion.div
                      key={pid}
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                      title={found.name}
                      className="w-7 h-7 rounded-lg bg-fc-success/15 border border-fc-success/40 flex items-center justify-center text-fc-success"
                    >
                      <BagIcon className="w-3.5 h-3.5" />
                    </motion.div>
                  );
                })
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Warning / Overspending Feedback */}
      <AnimatePresence>
        {warningMsg && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-4 rounded-xl bg-fc-warning/10 border border-fc-warning/40 flex items-start gap-3"
            role="alert"
          >
            <AlertTriangle className="w-5 h-5 text-fc-warning flex-shrink-0 mt-0.5" />
            <div className="text-sm text-fc-text leading-relaxed">
              <p className="font-semibold text-fc-warning mb-1">Budget Limit Reached</p>
              <p>{warningMsg}</p>
              <p className="text-xs text-fc-text-secondary mt-2">
                <strong>Opportunity Cost:</strong> Choosing one item means giving up the chance to buy another when your money is limited.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!showSummary ? (
        <>
          {/* Item Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MARKET_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const isOwned = purchasedIds.includes(item.id);
              const canAfford = balance >= item.price;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  whileHover={!isOwned ? { y: -3 } : undefined}
                  className={`glass-panel p-4 flex flex-col justify-between gap-4 transition-colors ${
                    isOwned
                      ? 'border-fc-success/40 bg-fc-success/5'
                      : !canAfford
                        ? 'border-white/5 opacity-75'
                        : 'hover:border-fc-accent/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-xl bg-fc-accent/15 text-fc-accent">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold text-fc-text">{item.name}</h4>
                        <p className="text-xs text-fc-text-secondary mt-0.5">{item.description}</p>
                      </div>
                    </div>
                    <span className="font-heading font-bold text-fc-warning whitespace-nowrap">
                      {item.price} EC
                    </span>
                  </div>

                  <motion.button
                    whileTap={!isOwned ? { scale: 0.97 } : undefined}
                    onClick={() => handleBuy(item)}
                    disabled={isOwned}
                    className={`w-full py-2 px-4 rounded-xl font-heading font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                      isOwned
                        ? 'bg-fc-success/20 text-fc-success cursor-default'
                        : canAfford
                          ? 'bg-fc-accent text-white hover:bg-fc-accent/90'
                          : 'bg-white/5 text-fc-text-secondary border border-white/10 hover:bg-fc-warning/10 hover:text-fc-warning'
                    }`}
                  >
                    {isOwned ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Purchased
                      </>
                    ) : canAfford ? (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        Purchase ({item.price} EC)
                      </>
                    ) : (
                      'Not Enough EC'
                    )}
                  </motion.button>
                </motion.div>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleTryBuyAll}
              className="btn-secondary text-sm"
            >
              Try Buying Everything ({totalCatalogCost} EC)
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowSummary(true)}
              className="btn-primary text-sm"
            >
              Finish Shopping &amp; Review
            </motion.button>
          </div>
        </>
      ) : (
        /* Purchase Summary */
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-panel p-6 border-fc-success/30 space-y-4"
        >
          <h4 className="font-heading font-bold text-lg text-fc-text">Purchase Summary</h4>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-xl bg-white/5">
              <span className="text-xs text-fc-text-secondary block">Started With</span>
              <span className="font-heading font-bold text-fc-text">{STARTING_BALANCE} EC</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5">
              <span className="text-xs text-fc-text-secondary block">Total Spent</span>
              <span className="font-heading font-bold text-fc-accent">{totalSpent} EC</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5">
              <span className="text-xs text-fc-text-secondary block">Saved</span>
              <span className="font-heading font-bold text-fc-success">{balance} EC</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-fc-accent/10 border border-fc-accent/25 text-sm text-fc-text leading-relaxed">
            <p className="font-semibold text-fc-accent mb-1">What Your Choices Show:</p>
            <p>{getSpendingInsight()}</p>
          </div>

          {purchasedIds.length > 0 && (
            <div className="text-xs text-fc-text-secondary">
              Purchased:{' '}
              <span className="text-fc-text font-medium">
                {purchasedIds
                  .map((id) => MARKET_ITEMS.find((i) => i.id === id)?.name)
                  .filter(Boolean)
                  .join(', ')}
              </span>
            </div>
          )}

          <div className="flex flex-wrap justify-between gap-3 pt-2">
            <button onClick={handleReset} className="btn-secondary text-sm">
              Try Different Choices
            </button>
            <button onClick={onComplete} className="btn-primary text-sm">
              Continue Mission
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
