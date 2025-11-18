import { useState } from 'react';
import { db } from '../firebase';
import { ref, update } from 'firebase/database';

export const useRequestUpdateTodo = () => {
	const [isUpdating, setIsUpdating] = useState(false);

	const requestUpdateTodo = (id, todo) => {
		setIsUpdating(true);

		const todosDbReef = ref(db, `todos/${id}`);

		update(todosDbReef, todo);

		setIsUpdating(false);
	};

	return { requestUpdateTodo, isUpdating };
};
