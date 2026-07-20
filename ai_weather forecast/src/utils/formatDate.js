export function formatDate(timestamp, style = 'full') {
  const date = new Date(timestamp * 1000);

  if (style === 'day') {
    return new Intl.DateTimeFormat('en', { weekday: 'short' }).format(date);
  }

  if (style === 'time') {
    return new Intl.DateTimeFormat('en', {
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);
  }

  return new Intl.DateTimeFormat('en', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function buildDailyForecast(items) {
  const dailyItems = [];

  items.forEach((item) => {
    const date = item.dt_txt.split(' ')[0];
    const existing = dailyItems.find((entry) => entry.date === date);

    if (!existing) {
      dailyItems.push({
        date,
        temp: item.main.temp,
        description: item.weather[0].description,
        icon: item.weather[0].icon,
        dt: item.dt,
      });
    }
  });

  return dailyItems.slice(0, 5);
}
