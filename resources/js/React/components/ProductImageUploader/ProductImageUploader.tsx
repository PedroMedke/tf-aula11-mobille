import React, {
    useState,
    useImperativeHandle,
    forwardRef,
} from "react";
import type { ProductModel } from "@app/js/app.types";

export type ProductImageUploaderHandle = {
    enabled: () => void;
    disabled: () => void;
};

type ProductImageUploaderProps = {
    productModel: ProductModel;
};

const ProductImageUploader = forwardRef<ProductImageUploaderHandle, ProductImageUploaderProps>(
    ({ productModel }, ref) => {
        const [file, setFile] = useState<File | null>(null);
        const [isDisabled, setIsDisabled] = useState(false);
        const [isLoading, setIsLoading] = useState(false);
        const [successMsg, setSuccessMsg] = useState<string | null>(null);
        const [errorMsg, setErrorMsg] = useState<string | null>(null);

        // Métodos imperativos expostos ao componente pai
        useImperativeHandle(ref, () => ({
            enabled: () => setIsDisabled(false),
            disabled: () => setIsDisabled(true),
        }));

        const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
            if (event.target.files && event.target.files[0]) {
                setFile(event.target.files[0]);
                setSuccessMsg(null);
                setErrorMsg(null);
            }
        };

        const handleUpload = async () => {
            if (!file) {
                setErrorMsg("Selecione um arquivo antes de enviar.");
                return;
            }

            setIsLoading(true);
            setErrorMsg(null);
            setSuccessMsg(null);

            try {
                const formData = new FormData();
                formData.append("image", file);

                const response = await fetch(`/api/products/${productModel.id}/image`, {
                    method: "POST",
                    body: formData,
                });

                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.error || "Erro ao enviar imagem.");
                }

                setSuccessMsg("Imagem enviada com sucesso!");
                setFile(null);
            } catch (error: any) {
                setErrorMsg(error.message || "Erro inesperado no upload.");
            } finally {
                setIsLoading(false);
            }
        };

        return (
            <div className="card border-0 shadow-sm rounded-4 mt-3">
                <div className="card-body">
                    <h5 className="card-title mb-3">Upload de Imagem</h5>

                    {errorMsg && (
                        <div className="alert alert-danger py-2">{errorMsg}</div>
                    )}
                    {successMsg && (
                        <div className="alert alert-success py-2">{successMsg}</div>
                    )}

                    <div className="vstack gap-3">
                        <input
                            type="file"
                            className="form-control"
                            accept="image/*"
                            onChange={handleFileChange}
                            disabled={isDisabled || isLoading}
                        />

                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={handleUpload}
                            disabled={isDisabled || isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <span
                                        className="spinner-border spinner-border-sm me-2"
                                        role="status"
                                        aria-hidden="true"
                                    ></span>
                                    Enviando...
                                </>
                            ) : (
                                <>
                                    <i className="fa-solid fa-upload me-2"></i>
                                    Enviar Imagem
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        );
    }
);

ProductImageUploader.displayName = "ProductImageUploader";
export default ProductImageUploader;
