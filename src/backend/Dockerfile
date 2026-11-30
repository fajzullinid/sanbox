# Сборка
FROM golang:1.23-alpine AS builder

WORKDIR /app

# копируем только файлы зависимостей 
COPY go.mod go.sum ./
RUN go mod download

COPY . .

# Стадия для тестов
FROM builder AS test
RUN go test ./...

# Стадия для сборки бинарника
FROM builder AS build
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o /app/backend ./cmd/api

# Запуск 
# Используем distroless (минимальный образ без shell и пакетного менеджера)
FROM gcr.io/distroless/static-debian12

# Копируем бинарник из стадии сборки
COPY --from=build /app/backend /app/backend

# Distroless по умолчанию запускается от пользователя nonroot (UID 65532)
USER nonroot:nonroot

EXPOSE 8081

# Указываем полный путь к бинарнику
CMD ["/app/backend"]