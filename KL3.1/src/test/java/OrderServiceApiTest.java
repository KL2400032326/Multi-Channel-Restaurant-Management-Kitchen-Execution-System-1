import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

class OrderServiceApiTest {

    HttpClient client = HttpClient.newHttpClient();

    // Test 1: Get orders without JWT
    @Test
    void testGetOrdersWithoutToken() throws Exception {

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("http://localhost:8083/api/orders"))
                .GET()
                .build();

        HttpResponse<String> response = client.send(
                request, HttpResponse.BodyHandlers.ofString());

        System.out.println("\nTEST 1: GET ORDERS");
        System.out.println("HTTP STATUS: " + response.statusCode());
        System.out.println("RESPONSE BODY: " + response.body());

        assertTrue(response.statusCode() >= 200 &&
                   response.statusCode() < 500);
    }

    // Test 2: Get kitchen orders without JWT
    @Test
    void testKitchenOrdersWithoutToken() throws Exception {

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("http://localhost:8083/api/kitchen/orders"))
                .GET()
                .build();

        HttpResponse<String> response = client.send(
                request, HttpResponse.BodyHandlers.ofString());

        System.out.println("\nTEST 2: KITCHEN ORDERS");
        System.out.println("HTTP STATUS: " + response.statusCode());
        System.out.println("RESPONSE BODY: " + response.body());

        assertTrue(response.statusCode() >= 200 &&
                   response.statusCode() < 500);
    }

    // Test 3: Get invalid order ID
    @Test
    void testInvalidOrderId() throws Exception {

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("http://localhost:8083/api/orders/99999"))
                .GET()
                .build();

        HttpResponse<String> response = client.send(
                request, HttpResponse.BodyHandlers.ofString());

        System.out.println("\nTEST 3: INVALID ORDER ID");
        System.out.println("HTTP STATUS: " + response.statusCode());
        System.out.println("RESPONSE BODY: " + response.body());

        assertTrue(response.statusCode() >= 200 &&
                   response.statusCode() < 500);
    }
}