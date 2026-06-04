
module.exports = function(req, res, next) {
  const date = new Date();
  const hour = date.getHours();
  const day = date.getDay(); // 0 Sunday - 6 Saturday

  const isWorkingDay = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWorkingDay && isWorkingHour) {
    next();
  } else {
    res.send('<h1>Site disponible uniquement du lundi au vendredi, 9h-17h</h1>');
  }
};
