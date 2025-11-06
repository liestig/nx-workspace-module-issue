import {Injectable} from '@nestjs/common';
import {exampleLib} from "@org/example-lib";

@Injectable()
export class AppService {
    getData(): string {
        return exampleLib();
    }
}
