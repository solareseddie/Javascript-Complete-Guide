const sayHello1 = (name = 'Max') => {
  console.log('Hi ' + name);
};

const sayHello2 = (hi, name) => {
  console.log(hi + ' ' + name);
};

const sayHello3 = () => {
  console.log('Hi Eddie');
};

const sayHello4 = name => {
  return 'Hi ' + name;
};

const notEmpty = () => {
  console.log('No string is empty!');
};

const checkInput = (cb, ...phrases) => {
  let hasEmpty = false;
  
  for (const str of phrases) {
    if (str === '') {
      hasEmpty = true;
      break;
    }
  }

  if (!hasEmpty) {
    cb();
  }
};

sayHello1('Eddie');
sayHello2('Hi', 'Eddie');
sayHello3();
console.log(sayHello4('Eddie'));
checkInput(notEmpty, 'well', 'hello', 'there');