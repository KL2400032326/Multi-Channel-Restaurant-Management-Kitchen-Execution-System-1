import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

class UserServiceApiTest {

    HttpClient client = HttpClient.newHttpClient();

    // Test 1: Valid Login
    @Test
    void testValidLogin() throws Exception {

        String body = """
        {
            "email": "customer@example.com",
            "password": "Customer@123"
        }
        """;

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("http://localhost:8081/api/auth/login"))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(body))
                .build();

        HttpResponse<String> response = client.send(
                request, HttpResponse.BodyHandlers.ofString());

        System.out.println("Valid Login Status: " + response.statusCode());
        System.out.println("Response: " + response.body());

        assertEquals(200, response.statusCode());
    }

    // Test 2: Invalid Login
    @Test
    void testInvalidLogin() throws Exception {

        String body = """
        {
            "email": "customer@example.com",
            "password": "WrongPassword"
        }
        """;

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("http://localhost:8081/api/auth/login"))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(body))
                .build();

        HttpResponse<String> response = client.send(
                request, HttpResponse.BodyHandlers.ofString());

        System.out.println("Invalid Login Status: " + response.statusCode());

        assertTrue(response.statusCode() == 401 ||
                   response.statusCode() == 403);
    }

    // Test 3: Access Users Without JWT
    @Test
    void testGetUsersWithoutToken() throws Exception {

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("http://localhost:8081/api/users"))
                .GET()
                .build();

        HttpResponse<String> response = client.send(
                request, HttpResponse.BodyHandlers.ofString());

        System.out.println("Get Users Status: " + response.statusCode());

        assertTrue(response.statusCode() == 401 ||
                   response.statusCode() == 403);
    }
}