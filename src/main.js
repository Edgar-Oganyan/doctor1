import chalk from 'chalk';

export const numbers = (a) => {
  const colors = [chalk.red, chalk.green, chalk.blue];

  for (let i = 0; i < a; i++) {
    console.log(colors[i % 3](i));
  }
};

numbers(10);
