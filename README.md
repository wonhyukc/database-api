# MSSQL Orders API

Northwind `orders` 테이블의 데이터를 조회하는 TypeScript 기반 Express API입니다. Microsoft SQL Server(MSSQL)와 연결하여 전체 주문 조회, 주문 번호별 조회, 주문 일자별 조회 기능을 제공합니다.

## 사전 준비

- Node.js 18 이상
- pnpm 8 이상 (또는 npm)
- Microsoft SQL Server (Northwind 데이터베이스 및 `dbo.orders` 테이블)

## 설치

```bash
pnpm install
```

## 환경 변수 설정

프로젝트 루트에 `.env.local` 파일을 생성하고 아래 예시를 참고하여 값을 설정합니다.

```
DB_HOST=localhost
DB_PORT=1433
DB_NAME=northwind
DB_USER=your_username
DB_PASSWORD=your_password
PORT=3000
```


## 실행 방법

- 개발 모드

```bash
pnpm dev
```

- 빌드 및 프로덕션 실행

```bash
pnpm build
pnpm start
```

## API 엔드포인트

모든 엔드포인트의 기본 경로는 `/api` 입니다.

- 브라우저에서 `http://localhost:3000/` 으로 접속하면 아래 API들을 바로 호출해 볼 수 있는 샘플 페이지가 표시됩니다. 각 버튼을 클릭하면 응답을 페이지 내에서 확인할 수 있습니다.

- `GET /api/getOrdersAll`  
  모든 주문 목록을 반환합니다.

- `GET /api/getOrdersByOrderId?order_id=10248`  
  특정 주문 번호(`order_id`)의 주문 정보를 반환합니다.

- `GET /api/getOrdersByOrderDate?order_date=1996-07-04`  
  특정 날짜(`order_date`, `YYYY-MM-DD` 형식)에 생성된 주문 목록을 반환합니다.

## 응답 예시

```json
{
  "order_id": 10250,
  "customer_id": "HANAR",
  "employee_id": 4,
  "order_date": "1996-07-08",
  "required_date": "1996-08-05",
  "shipped_date": "1996-07-12",
  "ship_via": 2,
  "freight": 65.830002,
  "ship_name": "Hanari Carnes",
  "ship_address": "Rua do Paço, 67",
  "ship_city": "Rio de Janeiro",
  "ship_region": "RJ",
  "ship_postal_code": "05454-876",
  "ship_country": "Brazil"
}
```

## 오류 처리

- 필수 쿼리 파라미터가 누락되거나 형식이 잘못된 경우 `400 Bad Request`를 반환합니다.
- 조회 결과가 없으면 `404 Not Found`를 반환합니다.
- 서버 내부 오류가 발생할 경우 `500 Internal Server Error`를 반환합니다.

## 개발 참고

- `src/config/database.ts`에서 MSSQL `ConnectionPool`을 초기화하고 재사용합니다.
- `src/controllers/ordersController.ts`에서 `mssql` Request를 활용하여 파라미터 바인딩 및 쿼리를 수행합니다.
- `src/routes/orders.ts`에서 엔드포인트 라우팅을 설정합니다.
- `src/app.ts`는 Express 애플리케이션의 진입점이며 홈 화면에서 API 샘플을 확인할 수 있습니다.


