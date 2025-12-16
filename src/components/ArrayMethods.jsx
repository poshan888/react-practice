

const ArrayMethods = () => {

  let arr1 = [1, 2, 3];
  arr1.push(4);

  let arr2 = ['poshan', 'kumar', 'soneshwary'];
  arr2.pop('kumar');

  let arr3 = [1, 2, 3];
  arr3.shift();

  let arr4 = [1, 2, 3];
  arr4.unshift(0);
  let mult2 = arr4.map(x => x*2 );

  let skills = ['html', 'css', 'javascript', 'bootstrap']
  skills.push('ReactJS')

  let arr5 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  let divby2 = arr5.filter(x => x % 2 === 0);

  let aggreg = arr5.reduce((acc, curr) => acc + curr, 0);

  let forEachLoop = arr5.forEach(x => console.log(x));

  arr5.forEach(x => console.log(x));

  let found = arr5.find(x => x > 5);

  let getIndex = arr5.findIndex(x => x > 5);

  let hasValueCheck = arr5.includes(5);
  let hasValueCheck2 = arr5.includes(0);

  let someCheck = arr5.some(x => x % 3 === 0);

  let everyCondCheck = arr5.every(x => x % 2 === 0);

  let arr6 = [4, 7, 3, 9, 2, 6, 8, 1];
  let sortmethod = arr6.sort();
  let sortmethod2 = arr6.reverse();

  let concatMethod = arr1.concat(arr2) 
  let sliceMethod = arr6.slice(1, 4) // ask
  let spliceMethod = arr6.splice(1, 4, 4) //ask

  let indexOfMethod= arr5.indexOf(5);

  let arr7 = [1, [2,3,5], 4, 0];

  let flattenMethod = arr7.flat();

  return (
    <>
      <h5>Array Push: {arr1}</h5>
      <h5>Array Pop: {arr2}</h5>
      <h5>Array Shift: {arr3}</h5>
      <h5>Array Unshift: {arr4}</h5>
      <h5>Array Multi 2: {mult2}</h5>
      <h5>Array string push: {skills}</h5>
      <h5>Array Filter: {divby2}</h5>
      <h5>Array Aggregate values: {aggreg}</h5>
      <h5>Array For each loop: {forEachLoop}</h5>
      <h5>Array find method: {found}</h5>
      <h5>Array find index method: {getIndex}</h5>
      <h5>Array include method: {hasValueCheck}</h5>
      <h5>Array include method: {hasValueCheck2}</h5>
      <h5>Array some method: {someCheck}</h5>
      <h5>Array some method: {someCheck}</h5>
      <h5>Array every method: {everyCondCheck}</h5>
      <h5>Array sort method: {sortmethod}</h5>
      <h5>Array reverse method: {sortmethod2}</h5>
      <h5>Array concat method: {concatMethod}</h5>
      <h5>Array slice method: {sliceMethod}</h5>
      <h5>Array splice method: {spliceMethod}</h5> 
      <h5>Array indexOf method: {indexOfMethod}</h5>
      <h5>Array flatten method: {flattenMethod}</h5>
    </>
  )
}

export default ArrayMethods