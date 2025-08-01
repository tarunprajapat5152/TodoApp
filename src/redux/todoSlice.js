import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  categories: [
    {
      id: 1,
      name: 'All',
      show: true,
      tasks: [],
    },
    {
      id: 2,
      name: 'Work',
      show: true,
      tasks: [{ id: '1', title: 'Work Todo', time: '6pm' }],
    },
    {
      id: 3,
      name: 'Personal',
      show: true,
      tasks: [{ id: '2', title: 'Personal Todo', time: '6pm' }],
    },
    {
      id: 4,
      name: 'Shopping',
      show: true,
      tasks: [{ id: '3', title: 'Shopping Todo', time: '6pm' }],
    },
    {
      id: 5,
      name: 'Gaming',
      show: true,
      tasks: [{ id: '4', title: 'Gaming Todo', time: '6pm' }],
    },
  ],
};

const TodoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addCategorie: (state, action) => {
      const alreadyPresent = state.categories.some(
        item => item.name === action.payload,
      );

      state.categories.map(item => {
        console.log('-------------------', item);
      });
      console.log('----------------', state.categories);
      if (!alreadyPresent) {
        state.categories.push({
          id: state.categories.length + 1,
          name: action.payload,
          show: true,
          tasks: [],
        });
      }
    },
    hideShowCategorie: (state, action) => {
      const categorieIndex = state.categories.findIndex(
        categorie => categorie.name === action.payload,
      );
      if (categorieIndex !== -1) {
        const check = state.categories[categorieIndex].show;
        if (check) {
          const ans = (state.categories[categorieIndex].show = false);
          console.log('check1', ans);
        } else {
          const ans1 = (state.categories[categorieIndex].show = true);
          console.log('check2', ans1);
        }
      }
    },
    removeCategorie: (state, action) => {
      state.categories = state.categories.filter(
        categorie => categorie.name !== action.payload,
      );
    },
    addTask: (state, action) => {
      const { categorieName, task } = action.payload;
      const categorie = state.categories.find(
        categorie => categorie.name === categorieName,
      );
      console.log('huuuuuuuuuu', categorie);
      console.log(categorie.tasks.unshift(task));
    },
    updateTask: (state, action) => {
      // pending
      const { selectedCategorie, input } = action.payload;
      const categorieIndex = state.categories.findIndex(
        categorie => categorie.name === selectedCategorie.name,
      );
      if (categorieIndex !== -1) {
        console.log(state.categories[categorieIndex]);
        state.categories[categorieIndex].name = input;
      }
    },
    removeTask: (state, action) => {
      // pending
      const { taskId, categorieName } = action.payload;
      const categorieIndex = state.categories.findIndex(
        categorie => categorie.name === categorieName,
      );

      if (categorieIndex !== -1) {
        const updateTask = state.categories[categorieIndex].tasks.filter(
          task => task.id !== taskId,
        );
        state.categories[categorieIndex].tasks = updateTask;
      }
    },
  },
});

export const {
  addCategorie,
  hideShowCategorie,
  removeCategorie,
  addTask,
  updateTask,
  removeTask,
} = TodoSlice.actions;
export default TodoSlice.reducer;
