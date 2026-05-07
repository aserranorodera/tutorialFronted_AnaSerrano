import { Pageable } from "../../core/model/page/Pageable";
import { Loan } from "./loan";

export class LoanPages {
    content: Loan[];
    pageable: Pageable;
    totalElements: number;
}