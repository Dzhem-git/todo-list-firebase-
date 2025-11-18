import { useState } from 'react';
import { db } from '../firebase';
import { ref, remove } from 'firebase/database';

export const useRequestDeleteTodo = () => {
	const [isDeleting, setIsDeleting] = useState(false);

	const requestDeleteTodo = (id) => {
		setIsDeleting(true);

		const todosDbReef = ref(db, `todos/${id}`);

		remove(todosDbReef);

		setIsDeleting(false);
	};

	return { requestDeleteTodo, isDeleting };
};
