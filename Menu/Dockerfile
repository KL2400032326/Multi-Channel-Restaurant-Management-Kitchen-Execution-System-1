FROM maven:3.9.9-eclipse-temurin-17 AS build

WORKDIR /app

# Copy complete project including root pom.xml
COPY . .

# Build Menu module
RUN mvn -f pom.xml -pl Menu -am clean package -DskipTests

FROM eclipse-temurin:17-jre

WORKDIR /app

COPY --from=build /app/Menu/target/*.jar app.jar

ENTRYPOINT ["sh", "-c", "java -Xms64m -Xmx256m -jar app.jar --server.port=${PORT:-10000}"]
