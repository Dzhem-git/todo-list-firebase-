import { useState, useEffect } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '../firebase';

export const useRequestGetTodos = () => {
	const [todos, setTodos] = useState([]);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		const todosDbReef = ref(db, 'todos');

		return onValue(todosDbReef, (snapshot) => {
			const loadedTodos = snapshot.val() || {};

			const objectTodos = Object.entries(loadedTodos).map(([id, item]) => ({
				id,
				...item,
			}));

			setTodos(objectTodos);
			setIsLoading(false);
		});
	}, []);

	return { todos, isLoading };
};
