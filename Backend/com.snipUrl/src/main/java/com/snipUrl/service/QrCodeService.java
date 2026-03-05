package com.snipUrl.service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;

import org.springframework.stereotype.Service;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.WriterException;
import com.google.zxing.client.j2se.MatrixToImageWriter;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;

@Service
public class QrCodeService {

	public byte[] generateQrCode(String url, int width, int height) throws Exception
	{
		try {
			QRCodeWriter writer = new QRCodeWriter();
			BitMatrix bitMatrix= writer.encode(url, BarcodeFormat.QR_CODE, width, height);
			
			ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
			MatrixToImageWriter.writeToStream(bitMatrix, "PNG", outputStream);
			
			return outputStream.toByteArray();
			
		}
		catch (WriterException | IOException e) {
			throw new Exception("Failed to generate QR Code", e);
		}
	}
	
}













