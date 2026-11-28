import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

class MenuServiceApiTest {

    HttpClient client = HttpClient.newHttpClient();

    // Test 1: Get all menu items
    @Test
    void testGetAllMenuItems() throws Exception {

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("http://localhost:8082/api/menu"))
                .GET()
                .build();

        HttpResponse<String> response = client.send(
                request, HttpResponse.BodyHandlers.ofString());

        System.out.println("Menu Response: " + response.body());

        assertEquals(200, response.statusCode());
    }

    // Test 2: Get menu item by ID
    @Test
    void testGetMenuItemById() throws Exception {

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("http://localhost:8082/api/menu/1"))
                .GET()
                .build();

        HttpResponse<String> response = client.send(
                request, HttpResponse.BodyHandlers.ofString());

        System.out.println("Item Response: " + response.body());

        assertEquals(200, response.statusCode());
    }

    // Test 3: Get invalid menu item
    @Test
    void testInvalidMenuItem() throws Exception {

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("http://localhost:8082/api/menu/99999"))
                .GET()
                .build();

        HttpResponse<String> response = client.send(
                request, HttpResponse.BodyHandlers.ofString());

        System.out.println("Invalid Item Status: " + response.statusCode());

        assertEquals(404, response.statusCode());
    }
}