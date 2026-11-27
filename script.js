const studentName = 'Учебный профиль';
const courseName = 'Основы веб-разработки';
let completedTasks = 10;
const totalTasks = 10;
const hoursSpent = 15;

const remainingTasks = totalTasks - completedTasks;
const progress = Math.round(completedTasks / totalTasks * 100);
const average = completedTasks === 0 ? 0 : hoursSpent / completedTasks;

console.log(`Студент: ${studentName}`);
console.log(`Курс: ${courseName}`);
console.log(`Осталось заданий: ${remainingTasks}`);
console.log(`Прогресс: ${progress}%`);
console.log(`Часов на задание: ${average}`);

if (completedTasks === totalTasks) {
    console.log('Спринт завершён');
} else {
    console.log('Продолжайте работу');
}
if (progress >= 80) {
    console.log('Финиш близко');
}
