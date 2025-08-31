# Use OpenJDK 17 as base image
FROM openjdk:17-jdk-slim

# Set working directory
WORKDIR /app

# Copy Maven wrapper and pom.xml
COPY mvnw .
COPY mvnw.cmd .
COPY .mvn .mvn
COPY pom.xml .

# Make Maven wrapper executable
RUN chmod +x ./mvnw

# Download and extract Maven if wrapper fails
RUN apt-get update && apt-get install -y wget && \
    wget -O ./mvnw.tar.gz https://apache.uconn.edu/maven/maven-3/3.9.5/binaries/apache-maven-3.9.5-bin.tar.gz && \
    tar -xzf ./mvnw.tar.gz && \
    mv apache-maven-3.9.5 maven && \
    rm ./mvnw.tar.gz

# Set environment variables
ENV MAVEN_HOME=/app/maven
ENV PATH="$MAVEN_HOME/bin:$PATH"
ENV MAVEN_PROJECTBASEDIR=/app

# Download dependencies using Maven directly
RUN ./mvnw --version || mvn --version
RUN ./mvnw dependency:go-offline -B || mvn dependency:go-offline -B

# Copy source code
COPY src ./src

# Build the application using Maven directly as fallback
RUN ./mvnw clean package -DskipTests || mvn clean package -DskipTests

# Expose port
EXPOSE 8080

# Run the application
CMD ["java", "-jar", "target/match-analytics-lite-0.0.1-SNAPSHOT.jar"]
