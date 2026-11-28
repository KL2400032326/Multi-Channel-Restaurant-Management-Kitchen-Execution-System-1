
FROM maven:3.9.9-eclipse-temurin-17 AS build

WORKDIR /app

# Copy root Maven parent POM
COPY pom.xml ./pom.xml

# Copy Menu module
COPY Menu/pom.xml ./Menu/pom.xml
COPY Menu/src ./Menu/src

# Build from the root Maven project
RUN mvn -f pom.xml -pl Menu -am clean package -DskipTests

FROM eclipse-temurin:17-jre

WORKDIR /app

COPY --from=build /app/Menu/target/*.jar app.jar

EXPOSE 10000

ENTRYPOINT ["java", "-Xms64m", "-Xmx256m", "-jar", "app.jar", "--server.port=10000"]
