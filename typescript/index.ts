type User = {
  id: number;
  firstName: string;
  lastNamme: string;
};

type ApiResult = {
  data: User[];
  statusCode: number;
  error?: string;
};

const resultA: ApiResult = {
  data: [
    {
      id: 1,
      firstName: "Nazar",
      lastNamme: "Truhan",
    },
    {
      id: 2,
      firstName: "Jurii",
      lastNamme: "Horbunov",
    },
    {
      id: 3,
      firstName: "Olha",
      lastNamme: "Thumko",
    },
  ],
  statusCode: 200,
};

const resultB: ApiResult = {
  data: [],
  statusCode: 404,
  error: "Not Found",
};

console.log(resultA);
console.log(resultB);
