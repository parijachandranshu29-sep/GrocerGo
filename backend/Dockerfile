# Stage 1: build the jar with Maven (this stage has Maven built in, no mvnw needed)
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
RUN mvn -B dependency:go-offline
COPY src ./src
RUN mvn -B clean package -DskipTests

# Stage 2: run the jar with just a lightweight Java runtime
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /app/target/grocergo-backend-1.0.0.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
