
FROM maven:3.9.9-eclipse-temurin-17 AS build

WORKDIR /app

COPY Menu/pom.xml pom.xml
COPY Menu/src src

RUN mvn clean package -DskipTests

FROM eclipse-temurin:17-jre

WORKDIR /app

COPY --from=build /app/target/*.jar app.jar

EXPOSE 10000

ENTRYPOINT ["java", "-Xms64m", "-Xmx256m", "-jar", "app.jar", "--server.port=10000"]
