import { useState } from 'react';
import style from './App.module.css';

export default function App() {
	const [operator, setOperator] = useState('');
	const [operand1, setOperand1] = useState('');
	const [operand2, setOperand2] = useState('');
	const numBtnArr = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
	const actionBtnArr = ['C', '+', '-', '='];
	const [result, setResult] = useState(false);

	const clickAction = (action) => {
		if (action === 'C') {
			setOperand1('');
			setOperand2('');
			setOperator('');
			setResult(false);
			return;
		} else if (action === '+' || action === '-') {
			setOperator(action);
			setResult(false);
		}
		if (action === '=') {
			if (operator === '+' && operand1 && operand2) {
				setOperand1(Number(operand1) + Number(operand2));
				setOperand2('');
			} else if (operator === '-' && operand1 && operand2) {
				setOperand1(Number(operand1) - Number(operand2));
				setOperand2('');
			}
			setOperator('');
			setResult(true);
		}
	};

	const clickNumber = (num) => {
		if (!operator) {
			if (operand1 === '0') {
				setOperand1(num);
				return;
			} else {
				setOperand1((prev) => prev + num);
			}
		} else {
			if (operand2 === '0') {
				setOperand2(num);
				return;
			} else {
				setOperand2((prev) => prev + num);
			}
		}
	};
	console.log(result);
	return (
		<wrapper className={style.wrapper}>
			<div className={style.app}>
				<h2 style={{ display: 'inline-block', alignSelf: 'flex-start' }}>CASIO</h2>
				<div className={result ? `${style.display} ${style.result}` : style.display}>
					{operand1}
					{operand1 ? operator : '0'}
					{operand2}
				</div>

				<div>
					{actionBtnArr.map((actionBtnEl) => (
						<button
							className={style['btn__action']}
							key={actionBtnEl}
							onClick={() => clickAction(actionBtnEl)}
						>
							{actionBtnEl}
						</button>
					))}
				</div>
				<div className={style['App__number-box']}>
					{numBtnArr.map((numberBtnEl) => (
						<button
							className={style['btn__number']}
							key={numberBtnEl}
							onClick={() => clickNumber(numberBtnEl)}
						>
							{numberBtnEl}
						</button>
					))}
				</div>
			</div>
		</wrapper>
	);
}
