
FROM maven:3.9.9-eclipse-temurin-17 AS build

WORKDIR /app

# Copy the complete repository so Maven can find the parent POM
# and all modules declared in the root pom.xml.
COPY . .

# Build the Order Service and its required Maven dependencies
RUN mvn -f pom.xml -pl KL3.1 -am clean package -DskipTests

FROM eclipse-temurin:17-jre

WORKDIR /app

COPY --from=build /app/KL3.1/target/*.jar app.jar

EXPOSE 10000

ENTRYPOINT ["sh", "-c", "java -Xms64m -Xmx256m -jar app.jar --server.port=${PORT:-10000}"]
