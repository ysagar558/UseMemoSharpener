import React, { useState, useCallback, useMemo } from 'react';

import './App.css';
import DemoList from './components/Demo/DemoList';
import Button from './components/UI/Button/Button';

function App() {
  const [listTitle, setListTitle] = useState('My List');
  const [isAscending,setIsAscending]=useState(false);

  const changeButtonTitle=()=>{
    setIsAscending((prev)=>!prev);
  }

  const changeTitleHandler = useCallback(() => {
    setListTitle('New Title');
  }, []);

  const listItems = useMemo(() => [5, 3, 1, 10, 9], []);

  return (
    <div className="app">
      <DemoList title={listTitle} items={listItems} order={isAscending} />
      <Button onClick={changeTitleHandler}>Change List Title</Button>
      <Button onClick={changeButtonTitle}>{isAscending?"Change to Ascending order":"Change to Descending order"}</Button>
    </div>
  );
}

export default App;