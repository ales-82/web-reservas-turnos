<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;


class MercadoPagoController extends Controller
{   

    private $frontURL;

    public function __construct(){
        $this->frontURL = env('APP_URL_FRONT');
    }

    public function createPreference(Request $request)
    {
      $accessToken = env('MERCADOPAGO_ACCESS_TOKEN');
      $preferenceData = [
            "items" => [
                [
                    "title" => $request->title,
                    "quantity" => 1,
                    "unit_price" => (float)$request->price
                ]
            ],
            "back_urls" => [
                "success" => env('REDIRECT_PAY_CONFIRM'),
                "failure" => env('REDIRECT_PAY_FAILED'),
                "pending" => env('REDIRECT_PAY_PENDING'),
                //"success" => "https://unrivalable-ayana-oligopoly.ngrok-free.dev/pago-verificado",
                //"failure"=> "https://unrivalable-ayana-oligopoly.ngrok-free.dev/servicios",
                //"success" => "https://escalone-test.web.app/pago-verificado",
                //"failure" => "http://localhost:5173",
                //"pending" => "http://localhost:5173"               
                //"failure" => "https://escalone-test.web.app/",
                //"pending" => "https://escalone-test.web.app/"
            ]
            //"auto_return" => "approved"            
        ];

         $idempotencyKey = uniqid('mp_', true);
         $response = Http::withHeaders([
            'Authorization' => 'Bearer ' . $accessToken,
            'Content-Type' => 'application/json',
            'X-Idempotency-Key' => $idempotencyKey
        ])->post('https://api.mercadopago.com/checkout/preferences', $preferenceData);

        if ($response->failed()) {
            return response()->json(['error' => $response->body()], 500);
        }

        $responseData = $response->json();

        return response()->json([
            'preferenceId' => $responseData['id'] ?? null,
            'init_point' => $responseData['init_point'] ?? null
        ]);
    }  

    public function webhook(Request $request){
         $data = $request->all();

        \Log::info('Webhook MercadoPago', $data);

        return response()->json(['status' => 'ok']);
    }

    //rutas rediregidas a Frontend React
    public function rutaAprobadoMP(){
        return redirect("{$this->frontURL}/pago-verificado");
    }   

    public function rutaFailedMP(){
        return redirect("{$this->frontURL}/servicios");
    }

    public function rutaPendingMP(){
        return redirect("{$this->frontURL}");
    }


}
