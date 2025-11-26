console.log("ДЗ 31.1. Асинхронні операції та робота з API в JavaScript");

const baseUrl = "https://jsonplaceholder.typicode.com";

async function getData(segment) {
  try {
    const response = await fetch(`${baseUrl}${segment}`);

    if (!response.ok) {
      return response.status;
    }
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error(error);

    return error.message;
  }
}

// Приклади використання:
// getData('/posts');           // Отримати всі пости
// getData('/posts/1');         // Отримати пост з ID 1
// getData('/users');           // Отримати всіх користувачів
// getData('/invalid');         // Тест помилки 404

async function postData(segment, data) {
  try {
    const response = await fetch(`${baseUrl}${segment}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorMessage = `Error: ${response.status} ${response.statusText}`;
      console.log(errorMessage);
      return errorMessage;
    }

    const result = await response.json();
    console.log(result);
    return result;
  } catch (error) {
    const errorMessage = `Error: ${error.message}`;
    console.log(errorMessage);

    return errorMessage;
  }
}

// Приклади використання:
// postData('/posts', {
//   title: 'Новий пост',
//   body: 'Це тіло нового посту',
//   userId: 1
// });

// postData('/comments', {
//   postId: 1,
//   name: 'Іван',
//   email: 'ivan@example.com',
//   body: 'Це коментар'
// });

async function putData(id, data) {
  try {
    const url = `${baseUrl}/posts/${id}`;

    const response = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorMessage = `Error: ${response.status} ${response.statusText}`;
      console.log(errorMessage);
      return errorMessage;
    }

    const result = await response.json();

    console.log(result);

    return result;
  } catch (error) {
    const errorMessage = `Error: ${error.message}`;
    console.log(errorMessage);

    return errorMessage;
  }
}

// Приклади використання:
// putData(1, {
//   id: 1,
//   title: 'Оновлений заголовок',
//   body: 'Оновлений текст посту',
//   userId: 1
// });

// putData(999, {
//   title: 'Тест неіснуючого ресурсу',
//   body: 'Цей пост не існує',
//   userId: 1
// });

async function patchData(id, data) {
  try {
    const url = `${baseUrl}/posts/${id}`;

    const response = await fetch(url, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorMessage = `Error: ${response.status} ${response.statusText}`;
      console.log(errorMessage);
      return errorMessage;
    }

    const result = await response.json();
    console.log(result);
    return result;
  } catch (error) {
    const errorMessage = `Error: ${error.message}`;
    console.log(errorMessage);

    return errorMessage;
  }
}

// Приклади використання:
// patchData(1, {
//   title: 'Частково оновлений заголовок'
// });

// patchData(1, {
//   body: 'Оновлений тільки текст посту'
// });

// patchData(1, {
//   title: 'Новий заголовок',
//   body: 'Новий текст'
// });

async function deleteData(id) {
  try {
    const url = `${baseUrl}/posts/${id}`;

    const response = await fetch(url, {
      method: "DELETE",
    });

    if (!response.ok) {
      console.log(
        `Failed to delete post with id ${id}. Status: ${response.status}`
      );
      return response.status;
    }

    console.log(`Post with id ${id} has been successfully deleted.`);
    return true;
  } catch (error) {
    console.log(`Error during deletion: ${error.message}`);
    return error.message;
  }
}

// Приклади використання:
// deleteData(1);    // Успішне видалення
// deleteData(999);  // Може повернути помилку, якщо ресурс не існує
// deleteData(10);   // Видалення посту з id 10

export { getData, postData, putData, patchData, deleteData };
