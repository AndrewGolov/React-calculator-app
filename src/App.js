import { useState } from 'react';
import style from './App.module.css';

export default function App() {
	const [action, setAction] = useState(null);
	const [operand, setOperand] = useState(null);
	const numBtnArr = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
	const actionBtnArr = ['C', '+', '-', '='];

	return (
		<div className={style.app}>
			<div className={style.display}>10 + 5 - 2</div>
			<div>
				{actionBtnArr.map((actionBtnEl) => (
					<button className={style['btn__action']}>{actionBtnEl}</button>
				))}
			</div>
			<div className={style['App__number-box']}>
				{numBtnArr.map((numberBtnEl) => (
					<button className={style['btn__number']}>{numberBtnEl}</button>
				))}
			</div>
		</div>
	);
}
