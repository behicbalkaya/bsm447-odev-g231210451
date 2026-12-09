export function formatTryPrice(price) {
  if (typeof price !== 'number' || Number.isNaN(price)) {
    return '-';
  }

  const maxDigits = Math.abs(price) < 1 ? 4 : 2;
  return `${price.toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: maxDigits,
  })} ₺`;
}

export function formatCompactNumber(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return '-';
  }

  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';

  const formatUnit = (divisor, suffix) => {
    const formatted = (abs / divisor).toFixed(2).replace('.', ',');
    return `${sign}${formatted} ${suffix}`;
  };

  if (abs >= 1e12) {
    return formatUnit(1e12, 'Tn');
  }
  if (abs >= 1e9) {
    return formatUnit(1e9, 'Mr');
  }
  if (abs >= 1e6) {
    return formatUnit(1e6, 'Mn');
  }
  if (abs >= 1e3) {
    return formatUnit(1e3, 'B');
  }

  return value.toLocaleString('tr-TR');
}

export function formatCompactTry(value) {
  const formatted = formatCompactNumber(value);
  return formatted === '-' ? '-' : `${formatted} ₺`;
}

export function formatChangePercent(percent) {
  if (typeof percent !== 'number' || Number.isNaN(percent)) {
    return {
      text: '-',
      isPositive: null,
      color: '#64748b',
    };
  }

  const isPositive = percent >= 0;
  const arrow = isPositive ? '▲' : '▼';
  const value = Math.abs(percent).toFixed(2).replace('.', ',');

  return {
    text: `${arrow} %${value}`,
    isPositive,
    color: isPositive ? '#16a34a' : '#dc2626',
  };
}
