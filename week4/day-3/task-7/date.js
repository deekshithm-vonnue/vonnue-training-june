function formatDate(date, format) {
  if (!(date instanceof Date)) {
    throw new Error("Invalid date");
  }

  let day = date.getDate();
  if (day < 10) day = "0" + day;
  let month = date.getMonth() + 1;
  if (month < 10) month = "0" + month;
  const year = date.getFullYear();

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "July",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  if (month == 12 && date == 31) {
    return true;
  }

  if (year % 400 == 0 || (year % 100 != 0 && year % 4 == 0)) {
    return true;
  }

  switch (format) {
    case "DD/MM/YYYY":
      return `${day}/${month}/${year}`;
    case "YYYY-MM-DD":
      return `${year}-${month}-${day}`;
    case "Month DD, YYYY":
      return `${months[date.getMonth()]} ${day}, ${year}`;
    case "relative":
      const now = new Date();
      const diff = now - date;
      if (diff == 0) return "Today";
      if (diff == 1) return "Yesterday";
      const days = Math.floor(diff / (1000 * 24 * 60 * 60));
      return `${days} days ago`;
    default:
      throw new Error("Unsupported format");
  }
}

module.exports = formatDate;
